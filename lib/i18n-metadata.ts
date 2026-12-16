import type { Metadata } from "next";
import type { Language } from "@/lib/i18n";
import { HTML_LANG, LANGUAGES, OG_LOCALE, pathInLanguage } from "@/lib/i18n";

export const SITE_URL = "https://ryusei-tsukamoto.meteora-cs.com";

const SITE_NAME: Record<Language, string> = {
  ja: "塚本隆正ポートフォリオ",
  en: "Ryusei Tsukamoto Portfolio",
  zh: "塚本隆正作品集",
  ko: "츠카모토 류세이 포트폴리오",
  es: "Portafolio de Ryusei Tsukamoto",
  fr: "Portfolio de Ryusei Tsukamoto", de: "Portfolio von Ryusei Tsukamoto", it: "Portfolio di Ryusei Tsukamoto", pt: "Portfólio de Ryusei Tsukamoto", nl: "Portfolio van Ryusei Tsukamoto", ar: "معرض أعمال Ryusei Tsukamoto", ru: "Портфолио Ryusei Tsukamoto", tr: "Ryusei Tsukamoto Portföyü", pl: "Portfolio Ryusei Tsukamoto", sv: "Portfolio Ryusei Tsukamoto",
};

type LocalizedMetadataOptions = {
  /** Japanese (default) path, e.g. "/profile" or "/" */
  path: string;
  language: Language;
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
};

/**
 * Metadata with canonical + hreflang (ja / en / zh-CN / ko / es / fr / de / it / pt / nl / ar / ru / tr / pl / sv / x-default)
 * alternates, localized Open Graph and Twitter cards.
 */
export function localizedMetadata({
  path,
  language,
  title,
  description,
  image = "/icon.png",
  noIndex = false,
}: LocalizedMetadataOptions): Metadata {
  const canonical = pathInLanguage(path, language);
  const languages: Record<string, string> = {};
  for (const lang of LANGUAGES) {
    languages[HTML_LANG[lang]] = pathInLanguage(path, lang);
  }
  languages["x-default"] = path;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME[language],
      locale: OG_LOCALE[language],
      alternateLocale: LANGUAGES.filter((lang) => lang !== language).map(
        (lang) => OG_LOCALE[lang]
      ),
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
