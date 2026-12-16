"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import {
  counterpartPath,
  HTML_LANG,
  LANGUAGE_NATIVE_NAME,
  LANGUAGE_WORD,
  LANGUAGES,
  languageHome,
  MANUAL_LANGUAGE_STORAGE_KEY,
  type Language,
} from "@/lib/i18n";

/**
 * Language dropdown: a "globe + current language (native name) + chevron"
 * box that opens a scrollable listbox of every supported language in its
 * native name. The list is generated from LANGUAGES / LANGUAGE_NATIVE_NAME
 * in lib/i18n.ts, so adding a language there adds it here automatically.
 * Selecting a language navigates to the counterpart URL of the current
 * page (or that language's home when no counterpart exists) via
 * LanguageProvider.setLanguage, which also records the manual choice.
 * The current language always comes from the URL.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const menuId = useId();

  const currentIndex = LANGUAGES.indexOf(language);

  const close = (refocusButton = false) => {
    setOpen(false);
    if (refocusButton) buttonRef.current?.focus();
  };

  const focusOption = (index: number) => {
    const next = (index + LANGUAGES.length) % LANGUAGES.length;
    optionRefs.current[next]?.focus({ preventScroll: true });
    optionRefs.current[next]?.scrollIntoView({ block: "nearest" });
  };

  const openAndFocus = (index: number) => {
    setOpen(true);
    // Options render on the next frame; focus after they exist.
    requestAnimationFrame(() => focusOption(index));
  };

  // Close on outside click/tap.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const select = (lang: Language) => {
    close();
    // Records the manual choice and navigates to the counterpart URL
    // (no-op navigation when the chosen language is already current).
    setLanguage(lang);
  };

  const onButtonKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (open) {
        focusOption(currentIndex);
      } else {
        openAndFocus(currentIndex);
      }
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
    }
  };

  const onOptionKeyDown = (event: React.KeyboardEvent, index: number, lang: Language) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusOption(index + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusOption(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusOption(0);
        break;
      case "End":
        event.preventDefault();
        focusOption(LANGUAGES.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        select(lang);
        break;
      case "Escape":
        event.preventDefault();
        close(true);
        break;
      case "Tab":
        close();
        break;
    }
  };

  return (
    <div ref={containerRef} className={`relative inline-block shrink-0 ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${LANGUAGE_WORD[language]}: ${LANGUAGE_NATIVE_NAME[language]}`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onButtonKeyDown}
        className="flex min-h-[40px] items-center gap-1.5 rounded-full border border-black/15 bg-white px-3 py-2 text-xs font-bold text-black transition-colors hover:border-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 rtl:tracking-normal"
      >
        <Globe size={15} aria-hidden="true" className="shrink-0 text-black/60" />
        <span lang={HTML_LANG[language]}>{LANGUAGE_NATIVE_NAME[language]}</span>
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`shrink-0 text-black/45 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {
        // Always rendered (hidden while closed) so the counterpart links
        // are present in the page markup.
        <div
          id={menuId}
          hidden={!open}
          role="listbox"
          aria-label={LANGUAGE_WORD[language]}
          className="absolute end-0 top-full z-50 mt-2 max-h-[min(70vh,24rem)] w-48 overflow-y-auto overscroll-contain rounded-2xl border border-black/10 bg-white p-1.5 text-start shadow-xl rtl:tracking-normal"
        >
          {LANGUAGES.map((lang, index) => {
            const isCurrent = lang === language;
            const href = counterpartPath(pathname, lang) ?? languageHome(lang);
            return (
              <a
                key={lang}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                href={href}
                hrefLang={HTML_LANG[lang]}
                lang={HTML_LANG[lang]}
                role="option"
                aria-selected={isCurrent}
                tabIndex={-1}
                onClick={(event) => {
                  // Plain click: SPA navigation via setLanguage (also
                  // records the manual choice). Modified clicks keep the
                  // real href so open-in-new-tab etc. still work.
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                    // Record the manual choice without navigating this tab.
                    try {
                      window.localStorage.setItem(MANUAL_LANGUAGE_STORAGE_KEY, lang);
                    } catch {}
                    close();
                    return;
                  }
                  event.preventDefault();
                  select(lang);
                }}
                onKeyDown={(event) => onOptionKeyDown(event, index, lang)}
                className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black ${
                  isCurrent
                    ? "bg-black font-black text-white"
                    : "font-medium text-black/70 hover:bg-black/5 hover:text-black focus:bg-black/5"
                }`}
              >
                <span>{LANGUAGE_NATIVE_NAME[lang]}</span>
                {isCurrent && <Check size={16} aria-hidden="true" className="shrink-0" />}
              </a>
            );
          })}
        </div>
      }
    </div>
  );
}
