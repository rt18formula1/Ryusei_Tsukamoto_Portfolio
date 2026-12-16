"use client";

import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ExternalLink, Link2, QrCode } from "lucide-react";
import type { LinktreeLink } from "@/lib/content";
import { SiteFooter } from "@/components/site-footer";
import { useLanguage } from "@/components/providers/language-provider";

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

function TrackableLink({ link }: { link: LinktreeLink }) {
  return (
    <a href={`/go/${link.slug}`} className="group flex min-h-14 items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 py-3.5 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-black/30 hover:shadow-lg">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-black/[.04] p-2"><img src={iconForLink(link)} alt="" className="h-full w-full object-contain" /></span>
      <span className="min-w-0 flex-1 truncate text-sm font-bold tracking-tight">{link.title}</span>
      <ExternalLink size={16} className="shrink-0 text-black/25 transition group-hover:text-black" />
    </a>
  );
}

export function LinktreePageClient({ links }: { links: LinktreeLink[] }) {
  const { language, localize } = useLanguage();
  const intro = {
    ja: "RT18が制作したF1イラストを投稿するアカウントです。フォロー、いいね、シェアをしていただけると嬉しいです。",
    en: "This account is dedicated to posting F1 illustrations created by RT18. We would greatly appreciate it if you could follow, like, and share!",
    zh: "本账号用于发布 RT18 创作的 F1 插画。欢迎关注、点赞与分享！",
    ko: "RT18이 제작한 F1 일러스트를 게시하는 계정입니다. 팔로우, 좋아요, 공유해 주시면 감사하겠습니다.",
    es: "Esta cuenta está dedicada a publicar ilustraciones de F1 creadas por RT18. ¡Te agradeceríamos mucho que nos siguieras, dieras me gusta y compartieras!", fr: "Ce compte est dédié à la publication d'illustrations F1 créées par RT18. Nous vous serions très reconnaissants de nous suivre, d'aimer et de partager !", de: "Dieser Account ist der Veröffentlichung von F1-Illustrationen von RT18 gewidmet. Wir freuen uns sehr über Ihr Folgen, Liken und Teilen!", it: "Questo account è dedicato alla pubblicazione delle illustrazioni di F1 di RT18. Saremo felicissimi se ci seguirai, metterai mi piace e condividerai!", pt: "Esta conta é dedicada à publicação das ilustrações de F1 do RT18. Ficaremos muito felizes se você seguir, curtir e compartilhar!", nl: "Dit account is gewijd aan het publiceren van de F1-illustraties van RT18. We zouden het geweldig vinden als je ons volgt, leuk vindt en deelt!", ar: "هذا الحساب مخصص لنشر رسوم F1 التي يبدعها RT18. سنكون سعداء جدًا بمتابعتك وإعجابك ومشاركتك!", ru: "Этот аккаунт посвящён публикации иллюстраций F1, созданных RT18. Будем очень благодарны за подписку, лайки и репосты!", tr: "Bu hesap, RT18 tarafından oluşturulan F1 illüstrasyonlarını paylaşmaya adanmıştır. Takip etmeniz, beğenmeniz ve paylaşmanız bizi çok mutlu eder!", pl: "To konto służy do publikowania ilustracji F1 tworzonych przez RT18. Będziemy bardzo wdzięczni za obserwowanie, polubienia i udostępnianie!", sv: "Det här kontot är tillägnat publicering av F1-illustrationer skapade av RT18. Vi skulle bli mycket glada om du följer, gillar och delar!",
  }[language];
  return (
    <main className="min-h-screen bg-[#dfe4e8] px-4 py-8 text-black sm:px-6 sm:py-12">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-black/55">
          <Link href={localize("/")} className="transition hover:text-black">← Portfolio Map</Link>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link href={localize("/wallet")} className="inline-flex items-center gap-1.5 transition hover:text-black"><QrCode size={14} /> {language === "zh" ? "QR 卡片" : language === "ko" ? "QR 카드" : language === "es" ? "Tarjeta QR" : language === "fr" ? "Carte QR" : language === "de" ? "QR-Karte" : language === "it" ? "Carta QR" : language === "pt" ? "Cartão QR" : language === "nl" ? "QR-kaart" : language === "ar" ? "بطاقة QR" : language === "ru" ? "QR-карта"  : language === "tr" ? "QR Kartı" : language === "pl" ? "Karta QR" : language === "sv" ? "QR-kort": "QR Card"}</Link>
          </div>
        </div>
        <section className="rounded-[2rem] bg-white/65 px-4 py-8 shadow-sm backdrop-blur sm:px-12 sm:py-12">
          <header className="text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-black shadow-xl"><img src="/icon.png" alt="" className="h-full w-full object-cover" /></div>
            <a href="https://rt18-formula1.meteora-cs.com/#top" className="mt-5 inline-block text-2xl font-black tracking-tight transition-opacity hover:opacity-60">rt18_formula1</a>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-black/65">{intro}</p>
            <div className="mt-5 flex items-center justify-center gap-3 text-black/45"><Link2 size={16} /><span className="text-[10px] font-black uppercase tracking-[0.25em]">Links</span></div>
          </header>
          <div className="mt-8 space-y-3">{links.map((link) => <TrackableLink key={link.slug} link={link} />)}</div>
        </section>
        <p className="mt-6 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">RT18_FORMULA1 · RYUSEI TSUKAMOTO</p>
      </div>
      <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-[1.5rem]"><SiteFooter /></div>
    </main>
  );
}
