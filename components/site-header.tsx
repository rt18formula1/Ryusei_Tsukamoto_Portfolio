"use client";

import { useState, useEffect } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { tr } from "@/lib/i18n";
import Link from "next/link";
import { useLanguage } from "@/components/providers/language-provider";

export function SiteHeader() {
  const { language, localize } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const navLinks: Array<{ href: string; label: string; badge?: string }> = [
    { href: "/portfolio/developer",       label: "Developer" },
    { href: "/disciplines/illustrator",   label: "Illustrator" },
    { href: "/disciplines/photographer",  label: "Photographer" },
    { href: "/disciplines/musician",      label: "Musician" },
    { href: "/disciplines/blogger",       label: "Blogger" },
    { href: "/disciplines/investor",      label: "Investor" },
    { href: "/portfolio",                 label: tr(language, "ポートフォリオ全一覧", "All Portfolio", "全部作品", "포트폴리오 전체 목록", "Todo el portafolio", "Tout le portfolio", "Gesamtes Portfolio", "Portfolio completo", "Portfólio completo", "Volledig portfolio", "معرض الأعمال كاملًا", "Всё портфолио", "Tüm Portföy", "Całe portfolio", "Hela portfolion") },
    { href: "/profile",                   label: tr(language, "プロフィール", "Profile", "个人简介", "프로필", "Perfil", "Profil", "Profil", "Profilo", "Perfil", "Profiel", "الملف الشخصي", "Профиль", "Profil", "Profil", "Profil") },
    { href: "/links",                     label: tr(language, "リンク一覧", "Links", "链接列表", "링크 목록", "Enlaces", "Liens", "Links", "Link", "Links", "Links", "الروابط", "Ссылки", "Bağlantılar", "Linki", "Länkar") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/10">
      <div className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href={localize("/")} className="flex flex-col group shrink-0">
          <span className="font-black text-lg md:text-xl tracking-tighter text-black group-hover:text-gray-600 transition-colors uppercase">
            RYUSEI TSUKAMOTO
          </span>
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-gray-400 -mt-0.5">
            Multi-Discipline Portfolio
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          <Link href={localize("/portfolio/developer")} className="text-xs font-bold uppercase tracking-widest text-black hover:text-gray-600 transition-colors">
            Developer
          </Link>
          <Link href={localize("/disciplines/illustrator")} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
            Illustrator
          </Link>
          <Link href={localize("/disciplines/photographer")} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
            Photographer
          </Link>
          <Link href={localize("/disciplines/musician")} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
            Musician
          </Link>
          <Link href={localize("/disciplines/blogger")} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
            Blogger
          </Link>
          <Link href={localize("/disciplines/investor")} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors">
            Investor
          </Link>
          <Link href={localize("/portfolio")} className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors border-s border-black/10 ps-6">
            {language === "zh" ? "全部作品 →" : language === "ko" ? "전체 작품 →" : language === "es" ? "Todas las obras →" : language === "fr" ? "Toutes les œuvres →" : language === "de" ? "Alle Werke →" : language === "it" ? "Tutte le opere →" : language === "pt" ? "Todas as obras →" : language === "nl" ? "Alle werken →" : language === "ar" ? "جميع الأعمال ←" : language === "ru" ? "Все работы →"  : language === "tr" ? "Tüm çalışmalar →" : language === "pl" ? "Wszystkie prace →" : language === "sv" ? "Alla verk →": "All Works →"}
          </Link>
        </nav>

        {/* Right: lang toggle + hamburger */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-[2px] bg-black transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-[2px] bg-black transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[2px] bg-black transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 top-[65px] z-40 bg-white overflow-y-auto">
          <nav className="container mx-auto px-6 py-8 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={localize(link.href)}
                onClick={closeMenu}
                className="py-4 text-xl font-black border-b border-black/5 hover:text-gray-600 transition-colors flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="bg-black text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase">
                      {link.badge}
                    </span>
                  )}
                </div>
                <span className="inline-block text-gray-300 text-base rtl:-scale-x-100">→</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
