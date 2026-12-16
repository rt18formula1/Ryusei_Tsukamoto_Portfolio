export type Language = "ja" | "en" | "zh" | "ko" | "es" | "fr" | "de" | "it" | "pt" | "nl" | "ar" | "ru" | "tr" | "pl" | "sv";

/** All supported languages, in switcher order. */
export const LANGUAGES: Language[] = ["ja", "en", "zh", "ko", "es", "fr", "de", "it", "pt", "nl", "ar", "ru", "tr", "pl", "sv"];

/** URL prefix per language. Japanese (default) has no prefix. */
export const LANGUAGE_PREFIX: Record<Language, string> = {
  ja: "",
  en: "/en",
  zh: "/zh",
  ko: "/ko",
  es: "/es",
  fr: "/fr",
  de: "/de", it: "/it", pt: "/pt", nl: "/nl", ar: "/ar", ru: "/ru", tr: "/tr", pl: "/pl", sv: "/sv",
};

/** Value for <html lang> and hreflang. */
export const HTML_LANG: Record<Language, string> = {
  ja: "ja",
  en: "en",
  zh: "zh-CN",
  ko: "ko",
  es: "es",
  fr: "fr",
  de: "de", it: "it", pt: "pt", nl: "nl", ar: "ar", ru: "ru", tr: "tr", pl: "pl", sv: "sv",
};

/** Open Graph locale per language. */
export const OG_LOCALE: Record<Language, string> = {
  ja: "ja_JP",
  en: "en_US",
  zh: "zh_CN",
  ko: "ko_KR",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE", it: "it_IT", pt: "pt_BR", nl: "nl_NL", ar: "ar_SA", ru: "ru_RU", tr: "tr_TR", pl: "pl_PL", sv: "sv_SE",
};

/** Short label shown in the language switcher. */
export const LANGUAGE_LABEL: Record<Language, string> = {
  ja: "JA",
  en: "EN",
  zh: "中文",
  ko: "한국어",
  es: "ES",
  fr: "FR",
  de: "DE", it: "IT", pt: "PT", nl: "NL", ar: "AR", ru: "RU", tr: "TR", pl: "PL", sv: "SV",
};

/**
 * Native name of each language, shown in the language dropdown.
 * Adding a language to LANGUAGES plus an entry here (and the other
 * Record<Language, ...> maps above) automatically adds it to the menu.
 */
export const LANGUAGE_NATIVE_NAME: Record<Language, string> = {
  ja: "日本語",
  en: "English",
  zh: "简体中文",
  ko: "한국어",
  es: "Español",
  fr: "Français",
  de: "Deutsch", it: "Italiano", pt: "Português", nl: "Nederlands", ar: "العربية", ru: "Русский", tr: "Türkçe", pl: "Polski", sv: "Svenska",
};

/** The word for "Language" in each language (dropdown aria-label). */
export const LANGUAGE_WORD: Record<Language, string> = {
  ja: "言語",
  en: "Language",
  zh: "语言",
  ko: "언어",
  es: "Idioma",
  fr: "Langue",
  de: "Sprache", it: "Lingua", pt: "Idioma", nl: "Taal", ar: "اللغة", ru: "Язык", tr: "Dil", pl: "Język", sv: "Språk",
};

/**
 * localStorage key recording only that the visitor manually chose a
 * language (and which one). It never overrides the language shown for a
 * URL — the URL stays the source of truth; the record only suppresses
 * the first-visit browser-language redirect from the Japanese root.
 */
export const MANUAL_LANGUAGE_STORAGE_KEY = "rt18_manual_language";

/**
 * Match a browser language tag (navigator.language / navigator.languages
 * entry) to a supported language, or null. Chinese only matches
 * Simplified variants, since the site's Chinese is zh-CN.
 */
export function languageFromBrowserTag(tag: string): Language | null {
  const normalized = tag.trim().toLowerCase().replace(/_/g, "-");
  if (!normalized) return null;
  const primary = normalized.split("-")[0];
  if (primary === "zh") {
    return normalized === "zh" || normalized.startsWith("zh-cn") || normalized.startsWith("zh-hans")
      ? "zh"
      : null;
  }
  return (LANGUAGES as string[]).includes(primary) ? (primary as Language) : null;
}

/** BCP-47 locale for date/number formatting. */
export const FORMAT_LOCALE: Record<Language, string> = {
  ja: "ja-JP",
  en: "en-US",
  zh: "zh-CN",
  ko: "ko-KR",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE", it: "it-IT", pt: "pt-BR", nl: "nl-NL", ar: "ar-SA-u-ca-gregory", ru: "ru-RU", tr: "tr-TR", pl: "pl-PL", sv: "sv-SE",
};

export type Localized<T> = Record<Language, T>;

/** Pick the value for a language from a { ja, en, zh, ko, es, fr, de, it, pt, nl, ar, ru, tr, pl, sv } object. */
export function pick<T>(language: Language, values: Localized<T>): T {
  return values[language];
}

/** Inline fifteen-way string choice: tr(language, ja, en, zh, ko, es, fr, de, it, pt, nl, ar, ru, turkish, polish, swedish). */
export function tr(language: Language, ja: string, en: string, zh: string, ko: string, es: string, fr: string, de: string, it: string, pt: string, nl: string, ar: string, ru: string, turkish: string, polish: string, swedish: string): string {
  return language === "ja" ? ja : language === "en" ? en : language === "zh" ? zh : language === "ko" ? ko : language === "es" ? es : language === "fr" ? fr : language === "de" ? de : language === "it" ? it : language === "pt" ? pt : language === "nl" ? nl : language === "ar" ? ar : language === "ru" ? ru : language === "tr" ? turkish : language === "pl" ? polish : swedish;
}

/** Arabic is the only right-to-left language. */
export function isRtlLanguage(language: Language): boolean {
  return language === "ar";
}

export const translations: Record<Language, Record<string, string>> = {
  ja: {
    navHome: "ホーム",
    navProfile: "プロフィール",
    navNews: "ニュース",
    navPortfolio: "ポートフォリオ",
    navRequest: "リクエスト",
    navContact: "コンタクト",
    navCalendar: "カレンダー",
    languageToggle: "English",
    admin: "Admin",
    newsMore: "→もっと見る",
    portfolioMore: "→もっと見る",
    newsSection: "News",
    portfolioSection: "Portfolio",
    profileHeading: "Profile",
    requestHeading: "リクエスト",
    requestText: "イラストのリクエストやご依頼はこちらからお願いします。",
    requestBtn: "リクエスト",
    contactHeading: "コンタクト",
    contactText: "ご質問やお問い合わせはこちらからお願いします。",
    contactBtn: "お問い合わせ",
    readMore: "続きを読む →",
    calendarSection: "Calendar",
  },
  en: {
    navHome: "Home",
    navProfile: "Profile",
    navNews: "News",
    navPortfolio: "Portfolio",
    navRequest: "Request",
    navContact: "Contact",
    navCalendar: "Calendar",
    languageToggle: "日本語",
    admin: "Admin",
    newsMore: "→ More",
    portfolioMore: "→ More",
    newsSection: "News",
    portfolioSection: "Portfolio",
    profileHeading: "Profile",
    requestHeading: "Request",
    requestText: "Please send your illustration requests and commissions from here.",
    requestBtn: "Request",
    contactHeading: "Contact",
    contactText: "Please send your questions and inquiries from here.",
    contactBtn: "Contact",
    readMore: "Read more →",
    calendarSection: "Calendar",
  },
  zh: {
    navHome: "首页",
    navProfile: "个人简介",
    navNews: "新闻",
    navPortfolio: "作品集",
    navRequest: "委托",
    navContact: "联系",
    navCalendar: "日历",
    languageToggle: "中文",
    admin: "Admin",
    newsMore: "→ 查看更多",
    portfolioMore: "→ 查看更多",
    newsSection: "新闻",
    portfolioSection: "作品集",
    profileHeading: "个人简介",
    requestHeading: "委托",
    requestText: "插画委托与约稿请从这里提交。",
    requestBtn: "委托",
    contactHeading: "联系",
    contactText: "如有问题或咨询，请从这里联系。",
    contactBtn: "联系我们",
    readMore: "继续阅读 →",
    calendarSection: "日历",
  },
  ko: {
    navHome: "홈",
    navProfile: "프로필",
    navNews: "뉴스",
    navPortfolio: "포트폴리오",
    navRequest: "의뢰",
    navContact: "문의",
    navCalendar: "캘린더",
    languageToggle: "한국어",
    admin: "Admin",
    newsMore: "→ 더보기",
    portfolioMore: "→ 더보기",
    newsSection: "뉴스",
    portfolioSection: "포트폴리오",
    profileHeading: "프로필",
    requestHeading: "의뢰",
    requestText: "일러스트 의뢰와 커미션은 이곳으로 부탁드립니다.",
    requestBtn: "의뢰하기",
    contactHeading: "문의",
    contactText: "질문이나 문의 사항은 이곳으로 부탁드립니다.",
    contactBtn: "문의하기",
    readMore: "계속 읽기 →",
    calendarSection: "캘린더",
  },
  es: {
    navHome: "Inicio",
    navProfile: "Perfil",
    navNews: "Noticias",
    navPortfolio: "Portafolio",
    navRequest: "Encargo",
    navContact: "Contacto",
    navCalendar: "Calendario",
    languageToggle: "Español",
    admin: "Admin",
    newsMore: "→ Ver más",
    portfolioMore: "→ Ver más",
    newsSection: "Noticias",
    portfolioSection: "Portafolio",
    profileHeading: "Perfil",
    requestHeading: "Encargo",
    requestText: "Envía tus encargos y solicitudes de ilustración desde aquí.",
    requestBtn: "Encargar",
    contactHeading: "Contacto",
    contactText: "Envía tus preguntas y consultas desde aquí.",
    contactBtn: "Contactar",
    readMore: "Leer más →",
    calendarSection: "Calendario",
  },
  fr: {
    navHome: "Accueil",
    navProfile: "Profil",
    navNews: "Actualités",
    navPortfolio: "Portfolio",
    navRequest: "Commande",
    navContact: "Contact",
    navCalendar: "Calendrier",
    languageToggle: "Français",
    admin: "Admin",
    newsMore: "→ Voir plus",
    portfolioMore: "→ Voir plus",
    newsSection: "Actualités",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Commande",
    requestText: "Envoyez vos commandes et demandes d'illustration depuis ici.",
    requestBtn: "Commander",
    contactHeading: "Contact",
    contactText: "Envoyez vos questions et demandes depuis ici.",
    contactBtn: "Nous contacter",
    readMore: "Lire la suite →",
    calendarSection: "Calendrier",
  },
  de: {
    navHome: "Startseite",
    navProfile: "Profil",
    navNews: "Neuigkeiten",
    navPortfolio: "Portfolio",
    navRequest: "Auftrag",
    navContact: "Kontakt",
    navCalendar: "Kalender",
    languageToggle: "Deutsch",
    admin: "Admin",
    newsMore: "→ Mehr ansehen",
    portfolioMore: "→ Mehr ansehen",
    newsSection: "Neuigkeiten",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Auftrag",
    requestText: "Senden Sie Ihre Illustrationsaufträge und -anfragen von hier aus.",
    requestBtn: "Bestellen",
    contactHeading: "Kontakt",
    contactText: "Senden Sie Ihre Fragen und Anfragen von hier aus.",
    contactBtn: "Kontaktieren Sie uns",
    readMore: "Weiterlesen →",
    calendarSection: "Kalender",
  },
  it: {
    navHome: "Pagina principale",
    navProfile: "Profilo",
    navNews: "Notizie",
    navPortfolio: "Portfolio",
    navRequest: "Commissione",
    navContact: "Contatti",
    navCalendar: "Calendario",
    languageToggle: "Italiano",
    admin: "Admin",
    newsMore: "→ Vedi altro",
    portfolioMore: "→ Vedi altro",
    newsSection: "Notizie",
    portfolioSection: "Portfolio",
    profileHeading: "Profilo",
    requestHeading: "Commissione",
    requestText: "Invia le tue commissioni e richieste di illustrazione da qui.",
    requestBtn: "Commissiona",
    contactHeading: "Contatti",
    contactText: "Invia le tue domande e richieste da qui.",
    contactBtn: "Contattaci",
    readMore: "Leggi di più →",
    calendarSection: "Calendario",
  }, pt: {
    navHome: "Página inicial",
    navProfile: "Perfil",
    navNews: "Notícias",
    navPortfolio: "Portfólio",
    navRequest: "Encomenda",
    navContact: "Contato",
    navCalendar: "Calendário",
    languageToggle: "Português",
    admin: "Admin",
    newsMore: "→ Ver mais",
    portfolioMore: "→ Ver mais",
    newsSection: "Notícias",
    portfolioSection: "Portfólio",
    profileHeading: "Perfil",
    requestHeading: "Encomenda",
    requestText: "Envie as suas encomendas e pedidos de ilustração por aqui.",
    requestBtn: "Encomendar",
    contactHeading: "Contato",
    contactText: "Envie as suas perguntas e dúvidas por aqui.",
    contactBtn: "Fale conosco",
    readMore: "Leia mais →",
    calendarSection: "Calendário",
  }, nl: {
    navHome: "Home",
    navProfile: "Profiel",
    navNews: "Nieuws",
    navPortfolio: "Portfolio",
    navRequest: "Opdracht",
    navContact: "Contact",
    navCalendar: "Kalender",
    languageToggle: "Nederlands",
    admin: "Admin",
    newsMore: "→ Meer bekijken",
    portfolioMore: "→ Meer bekijken",
    newsSection: "Nieuws",
    portfolioSection: "Portfolio",
    profileHeading: "Profiel",
    requestHeading: "Opdracht",
    requestText: "Stuur je illustratieopdrachten en aanvragen hierheen.",
    requestBtn: "Bestellen",
    contactHeading: "Contact",
    contactText: "Stuur je vragen hierheen.",
    contactBtn: "Neem contact op",
    readMore: "Lees meer →",
    calendarSection: "Kalender",

  }, ar: {
    navHome: "الرئيسية",
    navProfile: "الملف الشخصي",
    navNews: "الأخبار",
    navPortfolio: "معرض الأعمال",
    navRequest: "طلب خاص",
    navContact: "تواصل",
    navCalendar: "التقويم",
    languageToggle: "العربية",
    admin: "Admin",
    newsMore: "← عرض المزيد",
    portfolioMore: "← عرض المزيد",
    newsSection: "الأخبار",
    portfolioSection: "معرض الأعمال",
    profileHeading: "الملف الشخصي",
    requestHeading: "طلب خاص",
    requestText: "يرجى إرسال طلبات الرسم والطلبات الخاصة من هنا.",
    requestBtn: "طلب",
    contactHeading: "تواصل",
    contactText: "يرجى إرسال أسئلتك واستفساراتك من هنا.",
    contactBtn: "تواصل معنا",
    readMore: "اقرأ المزيد ←",
    calendarSection: "التقويم",
  },
  ru: {
    navHome: "Главная",
    navProfile: "Профиль",
    navNews: "Новости",
    navPortfolio: "Портфолио",
    navRequest: "Заказ",
    navContact: "Контакт",
    navCalendar: "Календарь",
    languageToggle: "Русский",
    admin: "Admin",
    newsMore: "→ Подробнее",
    portfolioMore: "→ Подробнее",
    newsSection: "Новости",
    portfolioSection: "Портфолио",
    profileHeading: "Профиль",
    requestHeading: "Заказ",
    requestText: "Отправляйте запросы и заказы иллюстраций отсюда.",
    requestBtn: "Заказать",
    contactHeading: "Контакт",
    contactText: "Отправляйте ваши вопросы и обращения отсюда.",
    contactBtn: "Связаться",
    readMore: "Читать далее →",
    calendarSection: "Календарь",
  }, tr: {
    navHome: "Ana Sayfa",
    navProfile: "Profil",
    navNews: "Haberler",
    navPortfolio: "Portföy",
    navRequest: "Sipariş",
    navContact: "İletişim",
    navCalendar: "Takvim",
    languageToggle: "Türkçe",
    admin: "Admin",
    newsMore: "→ Daha fazla",
    portfolioMore: "→ Daha fazla",
    newsSection: "Haberler",
    portfolioSection: "Portföy",
    profileHeading: "Profil",
    requestHeading: "Sipariş",
    requestText: "İllüstrasyon siparişlerinizi ve taleplerinizi buradan gönderin.",
    requestBtn: "Sipariş ver",
    contactHeading: "İletişim",
    contactText: "Sorularınızı ve başvurularınızı buradan gönderin.",
    contactBtn: "İletişime geç",
    readMore: "Devamını oku →",
    calendarSection: "Takvim",
  }, pl: {
    navHome: "Strona główna",
    navProfile: "Profil",
    navNews: "Aktualności",
    navPortfolio: "Portfolio",
    navRequest: "Zamówienie",
    navContact: "Kontakt",
    navCalendar: "Kalendarz",
    languageToggle: "Polski",
    admin: "Admin",
    newsMore: "→ Więcej",
    portfolioMore: "→ Więcej",
    newsSection: "Aktualności",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Zamówienie",
    requestText: "Wysyłaj zamówienia i zlecenia ilustracji stąd.",
    requestBtn: "Zamów",
    contactHeading: "Kontakt",
    contactText: "Wysyłaj swoje pytania i zapytania stąd.",
    contactBtn: "Skontaktuj się",
    readMore: "Czytaj więcej →",
    calendarSection: "Kalendarz",
  }, sv: {
    navHome: "Hem",
    navProfile: "Profil",
    navNews: "Nyheter",
    navPortfolio: "Portfolio",
    navRequest: "Beställning",
    navContact: "Kontakt",
    navCalendar: "Kalender",
    languageToggle: "Svenska",
    admin: "Admin",
    newsMore: "→ Mer",
    portfolioMore: "→ Mer",
    newsSection: "Nyheter",
    portfolioSection: "Portfolio",
    profileHeading: "Profil",
    requestHeading: "Beställning",
    requestText: "Skicka dina illustrationsbeställningar och uppdrag härifrån.",
    requestBtn: "Beställ",
    contactHeading: "Kontakt",
    contactText: "Skicka dina frågor och förfrågningar härifrån.",
    contactBtn: "Kontakta oss",
    readMore: "Läs mer →",
    calendarSection: "Kalender",
  },
};

export type TranslationKey = keyof (typeof translations)["ja"];

/** Paths that have a dedicated localized version under /en, /zh, /ko, /es, /fr, /de, /it, /pt, /nl, /ar, /ru, /tr, /pl and /sv. */
const LOCALIZED_EXACT_PATHS = new Set([
  "/",
  "/profile",
  "/links",
  "/portfolio",
  "/portfolio/developer",
  "/portfolio/dev",
  "/news",
  "/calendar",
  "/f1-database",
  "/shop",
  "/shop/commission",
  "/shop/inquiry",
  "/shop/cart",
  "/shop/checkout",
  "/shop/checkout/success",
  "/shop/mypage",
  "/shop/auth/login",
  "/shop/auth/register",
  "/cookie-privacy-policy",
  "/privacy",
  "/wallet",
  "/llms",
]);

const LOCALIZED_DYNAMIC_PATH =
  /^\/(news|portfolio|albums|backnumber)\/[^/]+$|^\/portfolio\/dev\/[^/]+$|^\/portfolio\/developer\/[^/]+(\/[^/]+)?$|^\/disciplines\/[^/]+(\/[^/]+)?$/;
const LOCALIZED_SHOP_PRODUCT_PATH =
  /^\/shop\/(?!cart$|checkout$|mypage$|commission$|inquiry$|auth$)[^/]+$/;

/** Language implied by a pathname: /en/* = en, /zh/* = zh, /ko/* = ko, /es/* = es, /fr/* = fr, /de/* = de, /it/* = it, /pt/* = pt, /nl/* = nl, /ar/* = ar, /ru/* = ru, /tr/* = tr, /pl/* = pl, /sv/* = sv, else ja. */
export function languageFromPathname(pathname: string): Language {
  for (const language of LANGUAGES) {
    const prefix = LANGUAGE_PREFIX[language];
    if (prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))) {
      return language;
    }
  }
  return "ja";
}

/** Strip any language prefix, returning the Japanese (default) path. */
export function stripLanguagePrefix(pathname: string): string {
  const prefix = LANGUAGE_PREFIX[languageFromPathname(pathname)];
  if (!prefix) return pathname;
  const stripped = pathname.slice(prefix.length);
  return stripped === "" ? "/" : stripped;
}

/** @deprecated Use stripLanguagePrefix. Kept for existing imports. */
export function stripEnglishPrefix(pathname: string): string {
  return stripLanguagePrefix(pathname);
}

export function isEnglishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "en";
}

export function isChinesePath(pathname: string): boolean {
  return languageFromPathname(pathname) === "zh";
}

export function isKoreanPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ko";
}

export function isSpanishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "es";
}

export function isFrenchPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "fr";
}

export function isGermanPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "de";
}

export function isItalianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "it";
}

export function isPortuguesePath(pathname: string): boolean {
  return languageFromPathname(pathname) === "pt";
}

export function isDutchPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "nl";
}

export function isArabicPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ar";
}

export function isRussianPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "ru";
}

export function isTurkishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "tr";
}

export function isPolishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "pl";
}

export function isSwedishPath(pathname: string): boolean {
  return languageFromPathname(pathname) === "sv";
}

/** Whether a (Japanese) path has localized versions under /en, /zh, /ko, /es, /fr, /de, /it, /pt, /nl, /ar, /ru, /tr, /pl and /sv. */
export function hasLocalizedVersion(pathname: string): boolean {
  const path = stripLanguagePrefix(pathname);
  return (
    LOCALIZED_EXACT_PATHS.has(path) ||
    LOCALIZED_DYNAMIC_PATH.test(path) ||
    LOCALIZED_SHOP_PRODUCT_PATH.test(path)
  );
}

/** @deprecated Use hasLocalizedVersion. Kept for existing imports. */
export function hasEnglishVersion(pathname: string): boolean {
  return hasLocalizedVersion(pathname);
}

/** Path of a Japanese base path in the given language. */
export function pathInLanguage(basePath: string, language: Language): string {
  const prefix = LANGUAGE_PREFIX[language];
  if (!prefix) return basePath;
  return basePath === "/" ? prefix : `${prefix}${basePath}`;
}

/**
 * Localize an internal href for the given language.
 * Hrefs without a localized version, external URLs, mailto: and pure
 * fragment links are returned unchanged.
 */
export function localizedPath(href: string, language: Language): string {
  if (language === "ja") return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)([?#].*)?$/);
  if (!match) return href;
  const path = match[1] || "/";
  const suffix = match[2] ?? "";
  const base = stripLanguagePrefix(path);
  if (!hasLocalizedVersion(base)) return href;
  return pathInLanguage(base, language) + suffix;
}

/** Counterpart URL of the current pathname in the target language, if any. */
export function counterpartPath(pathname: string, target: Language): string | null {
  const base = stripLanguagePrefix(pathname);
  if (!hasLocalizedVersion(base)) return null;
  return pathInLanguage(base, target);
}

/** Home path for a language (fallback when no counterpart exists). */
export function languageHome(language: Language): string {
  return pathInLanguage("/", language);
}

/**
 * DB content only has Japanese/English fields. English pages prefer the
 * English field; Japanese, Chinese, Korean, Spanish, French, German, Italian,
 * Portuguese, Dutch, Arabic, Russian, Turkish, Polish and Swedish pages prefer
 * Japanese (Chinese, Korean, Spanish, French, German, Italian, Portuguese,
 * Dutch, Arabic, Russian, Turkish, Polish and Swedish have no DB fields yet, so
 * they fall back to the Japanese original).
 */
export function dbText(
  language: Language,
  ja: string | null | undefined,
  en: string | null | undefined
): string {
  return (language === "en" ? en || ja : ja || en) ?? "";
}
