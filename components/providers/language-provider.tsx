"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Language, TranslationKey } from "@/lib/i18n";
import { counterpartPath, HTML_LANG, isRtlLanguage, languageFromBrowserTag, languageFromPathname, languageHome, localizedPath, MANUAL_LANGUAGE_STORAGE_KEY, translations } from "@/lib/i18n";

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
  // overrides the URL; localStorage only records a manual choice so the
  // first-visit browser-language redirect below stops firing.
  const language: Language = languageFromPathname(pathname);

  const setLanguage = useCallback(
    (next: Language) => {
      // Record the manual choice (even when it matches the current URL
      // language, so explicitly choosing Japanese also stops the
      // first-visit redirect). This never overrides the URL language.
      try {
        window.localStorage.setItem(MANUAL_LANGUAGE_STORAGE_KEY, next);
      } catch {
        // Storage unavailable (private mode etc.): navigation still works.
      }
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

  // First-visit initial language: when the session starts on the Japanese
  // root ("/"), no manual choice is recorded, and the browser language
  // matches a supported non-Japanese language, go to that language's
  // home. Client-side only and only for the initial page load — deep
  // links and later in-session navigation to "/" never redirect, and
  // canonical/hreflang are untouched.
  const initialPathnameRef = useRef(pathname);
  const initialRedirectCheckedRef = useRef(false);
  useEffect(() => {
    if (initialRedirectCheckedRef.current) return;
    initialRedirectCheckedRef.current = true;
    if (initialPathnameRef.current !== "/") return;
    try {
      if (window.localStorage.getItem(MANUAL_LANGUAGE_STORAGE_KEY)) return;
    } catch {
      return;
    }
    const tags =
      window.navigator.languages && window.navigator.languages.length > 0
        ? window.navigator.languages
        : [window.navigator.language];
    for (const tag of tags) {
      const matched = languageFromBrowserTag(tag);
      if (!matched) continue;
      if (matched !== "ja") {
        router.replace(
          languageHome(matched) + window.location.search + window.location.hash
        );
      }
      break;
    }
  }, [router]);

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
