export type Language = "ja" | "en";

export const translations = {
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
} as const;

export type TranslationKey = keyof (typeof translations)["ja"];

/** Paths that have a dedicated English version under /en. */
const ENGLISH_EXACT_PATHS = new Set([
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

const ENGLISH_DYNAMIC_PATH =
  /^\/(news|portfolio|albums|backnumber)\/[^/]+$|^\/portfolio\/dev\/[^/]+$|^\/portfolio\/developer\/[^/]+(\/[^/]+)?$|^\/disciplines\/[^/]+(\/[^/]+)?$/;
const ENGLISH_SHOP_PRODUCT_PATH =
  /^\/shop\/(?!cart$|checkout$|mypage$|commission$|inquiry$|auth$)[^/]+$/;

export function stripEnglishPrefix(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

export function isEnglishPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

export function hasEnglishVersion(pathname: string): boolean {
  const path = stripEnglishPrefix(pathname);
  return (
    ENGLISH_EXACT_PATHS.has(path) ||
    ENGLISH_DYNAMIC_PATH.test(path) ||
    ENGLISH_SHOP_PRODUCT_PATH.test(path)
  );
}

/**
 * Localize an internal href for the given language.
 * Hrefs without an English version, external URLs, mailto: and pure
 * fragment links are returned unchanged.
 */
export function localizedPath(href: string, language: Language): string {
  if (language === "ja") return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)([?#].*)?$/);
  if (!match) return href;
  const path = match[1] || "/";
  const suffix = match[2] ?? "";
  if (isEnglishPath(path)) return href;
  if (!hasEnglishVersion(path)) return href;
  return (path === "/" ? "/en" : `/en${path}`) + suffix;
}

/** Counterpart URL of the current pathname in the target language, if any. */
export function counterpartPath(pathname: string, target: Language): string | null {
  const base = stripEnglishPrefix(pathname);
  if (!hasEnglishVersion(base)) return null;
  if (target === "ja") return base;
  return base === "/" ? "/en" : `/en${base}`;
}
