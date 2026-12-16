"use client";

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Language, TranslationKey } from "@/lib/i18n";
import { counterpartPath, HTML_LANG, isRtlLanguage, languageFromPathname, languageHome, localizedPath, translations } from "@/lib/i18n";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
  /** Prefix an internal href with the active language prefix when a localized version exists. */
  localize: (href: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  // The URL is the source of truth: /en/* is English, /zh/* is Simplified
  // Chinese, /ko/* is Korean, /ar/* is Arabic (RTL), /ru/* is Russian,
  // /tr/* is Turkish, /pl/* is Polish, /sv/* is Swedish,
  // everything else is Japanese.
  // No localStorage preference
  // overrides the URL.
  const language: Language = languageFromPathname(pathname);

  const setLanguage = useCallback(
    (next: Language) => {
      if (next === language) return;
      // Navigate to the counterpart URL so the language is reflected in
      // the address (and shareable / indexable). Pages without a
      // counterpart fall back to that language's home page.
      const target = counterpartPath(pathname, next) ?? languageHome(next);
      if (target !== pathname) {
        router.push(target);
      }
    },
    [language, pathname, router]
  );

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language];
    document.documentElement.dir = isRtlLanguage(language) ? "rtl" : "ltr";
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage,
      t: (key) => translations[language][key],
      localize: (href) => localizedPath(href, language),
    };
  }, [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
