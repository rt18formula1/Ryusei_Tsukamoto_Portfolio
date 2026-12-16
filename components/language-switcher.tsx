"use client";

import { useLanguage } from "@/components/providers/language-provider";
import { LANGUAGE_LABEL, LANGUAGES } from "@/lib/i18n";

/**
 * JA / EN / 中文 / 한국어 / ES / FR / DE / IT / PT / NL / AR / RU / TR / PL / SV switcher. Navigates to the counterpart URL in the chosen
 * language, or to that language's home page when no counterpart exists
 * (handled by LanguageProvider.setLanguage).
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  return (
    <div
      className={`flex shrink-0 rounded-full border border-black/15 p-0.5 text-[10px] font-black uppercase tracking-widest rtl:tracking-normal ${className}`}
      role="group"
      aria-label="Language / 言語 / 语言 / 언어 / Idioma / Langue / Sprache / Lingua / Idioma / Taal / اللغة / Язык / Dil / Język / Språk"
    >
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => setLanguage(lang)}
          aria-pressed={language === lang}
          className={`rounded-full px-2.5 py-1 transition-all ${
            language === lang
              ? "bg-black text-white"
              : "text-black/45 hover:text-black"
          }`}
        >
          {LANGUAGE_LABEL[lang]}
        </button>
      ))}
    </div>
  );
}
