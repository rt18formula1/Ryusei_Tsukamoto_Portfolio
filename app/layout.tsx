import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CartProvider } from "@/components/shop/cart-context";
import { CookieBanner } from "@/components/cookie-banner";
import { DomainMigrationBanner } from "@/components/domain-migration-banner";
import {
  hasLocalizedVersion,
  HTML_LANG,
  isRtlLanguage,
  languageFromPathname,
  LANGUAGES,
  OG_LOCALE,
  pathInLanguage,
  stripLanguagePrefix,
  type Language,
} from "@/lib/i18n";

const SITE_COPY = {
  ja: {
    title: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ｜開発・イラスト・音楽・投資",
    description:
      "塚本隆正（Ryusei Tsukamoto）のポートフォリオサイトです。開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめています。",
    ogTitle: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
    ogDescription:
      "塚本隆正の開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめたポートフォリオサイトです。",
    twitterDescription:
      "塚本隆正の開発・イラスト・音楽・記事・投資リサーチのポートフォリオです。",
    siteName: "塚本隆正ポートフォリオ",
    locale: "ja_JP",
  },
  en: {
    title: "Ryusei Tsukamoto Portfolio | Development, Illustration, Music and Investing",
    description:
      "The portfolio of Ryusei Tsukamoto, bringing together development projects, illustrations, music, articles, and investment research.",
    ogTitle: "Ryusei Tsukamoto Portfolio",
    ogDescription:
      "Development projects, illustrations, music, articles, and investment research by Ryusei Tsukamoto.",
    twitterDescription:
      "The portfolio of Ryusei Tsukamoto: development, illustration, music, articles, and investment research.",
    siteName: "Ryusei Tsukamoto Portfolio",
    locale: "en_US",
  },
  zh: {
    title: "塚本隆正（Ryusei Tsukamoto）作品集｜开发・插画・音乐・投资",
    description:
      "塚本隆正（Ryusei Tsukamoto）的作品集网站，汇总开发项目、插画、音乐、文章与投资研究。",
    ogTitle: "塚本隆正（Ryusei Tsukamoto）作品集",
    ogDescription:
      "塚本隆正的开发项目、插画、音乐、文章与投资研究作品集网站。",
    twitterDescription:
      "塚本隆正的开发、插画、音乐、文章与投资研究作品集。",
    siteName: "塚本隆正作品集",
    locale: "zh_CN",
  },
  ko: {
    title: "츠카모토 류세이(Ryusei Tsukamoto) 포트폴리오｜개발·일러스트·음악·투자",
    description:
      "츠카모토 류세이(Ryusei Tsukamoto)의 포트폴리오 사이트입니다. 개발 프로젝트, 일러스트, 음악, 기사, 투자 리서치를 모았습니다.",
    ogTitle: "츠카모토 류세이(Ryusei Tsukamoto) 포트폴리오",
    ogDescription:
      "츠카모토 류세이의 개발 프로젝트, 일러스트, 음악, 기사, 투자 리서치를 모은 포트폴리오 사이트입니다.",
    twitterDescription:
      "츠카모토 류세이의 개발·일러스트·음악·기사·투자 리서치 포트폴리오입니다.",
    siteName: "츠카모토 류세이 포트폴리오",
    locale: "ko_KR",
  },
  es: {
    title: "Portafolio de Ryusei Tsukamoto | Desarrollo, ilustración, música e inversión",
    description:
      "El portafolio de Ryusei Tsukamoto, que reúne proyectos de desarrollo, ilustraciones, música, artículos e investigación de inversión.",
    ogTitle: "Portafolio de Ryusei Tsukamoto",
    ogDescription:
      "Proyectos de desarrollo, ilustraciones, música, artículos e investigación de inversión de Ryusei Tsukamoto.",
    twitterDescription:
      "El portafolio de Ryusei Tsukamoto: desarrollo, ilustración, música, artículos e investigación de inversión.",
    siteName: "Portafolio de Ryusei Tsukamoto",
    locale: "es_ES",
  },
  fr: {
    title: "Portfolio de Ryusei Tsukamoto | Développement, illustration, musique et investissement",
    description:
      "Le portfolio de Ryusei Tsukamoto, qui réunit projets de développement, illustrations, musique, articles et recherche en investissement.",
    ogTitle: "Portfolio de Ryusei Tsukamoto",
    ogDescription:
      "Projets de développement, illustrations, musique, articles et recherche en investissement de Ryusei Tsukamoto.",
    twitterDescription:
      "Le portfolio de Ryusei Tsukamoto : développement, illustration, musique, articles et recherche en investissement.",
    siteName: "Portfolio de Ryusei Tsukamoto",
    locale: "fr_FR",
  },
  de: {
    title: "Portfolio von Ryusei Tsukamoto | Entwicklung, Illustration, Musik und Investment",
    description:
      "Das Portfolio von Ryusei Tsukamoto, das Entwicklungsprojekte, Illustrationen, Musik, Artikel und Investment-Research zusammenführt.",
    ogTitle: "Portfolio von Ryusei Tsukamoto",
    ogDescription:
      "Entwicklungsprojekte, Illustrationen, Musik, Artikel und Investment-Research von Ryusei Tsukamoto.",
    twitterDescription:
      "Das Portfolio von Ryusei Tsukamoto: Entwicklung, Illustration, Musik, Artikel und Investment-Research.",
    siteName: "Portfolio von Ryusei Tsukamoto",
    locale: "de_DE",
  }, it: {
    title: "Portfolio di Ryusei Tsukamoto | Sviluppo, illustrazione, musica e investimenti",
    description:
      "Il portfolio di Ryusei Tsukamoto, che riunisce progetti di sviluppo, illustrazioni, musica, articoli e ricerca sugli investimenti.",
    ogTitle: "Portfolio di Ryusei Tsukamoto",
    ogDescription:
      "Progetti di sviluppo, illustrazioni, musica, articoli e ricerca sugli investimenti di Ryusei Tsukamoto.",
    twitterDescription:
      "Il portfolio di Ryusei Tsukamoto: sviluppo, illustrazione, musica, articoli e ricerca sugli investimenti.",
    siteName: "Portfolio di Ryusei Tsukamoto",
    locale: "it_IT",
  }, pt: {
    title: "Portfólio de Ryusei Tsukamoto | Desenvolvimento, ilustração, música e investimentos",
    description:
      "O portfólio de Ryusei Tsukamoto, que reúne projetos de desenvolvimento, ilustrações, música, artigos e pesquisa de investimentos.",
    ogTitle: "Portfólio de Ryusei Tsukamoto",
    ogDescription:
      "Projetos de desenvolvimento, ilustrações, música, artigos e pesquisa de investimentos de Ryusei Tsukamoto.",
    twitterDescription:
      "O portfólio de Ryusei Tsukamoto: desenvolvimento, ilustração, música, artigos e pesquisa de investimentos.",
    siteName: "Portfólio de Ryusei Tsukamoto",
    locale: "pt_BR",
  }, nl: {
    title: "Portfolio van Ryusei Tsukamoto | Ontwikkeling, illustratie, muziek en beleggen",
    description:
      "Het portfolio van Ryusei Tsukamoto, dat ontwikkelprojecten, illustraties, muziek, artikelen en beleggingsonderzoek samenbrengt.",
    ogTitle: "Portfolio van Ryusei Tsukamoto",
    ogDescription:
      "Ontwikkelprojecten, illustraties, muziek, artikelen en beleggingsonderzoek van Ryusei Tsukamoto.",
    twitterDescription:
      "Het portfolio van Ryusei Tsukamoto: ontwikkeling, illustratie, muziek, artikelen en beleggingsonderzoek.",
    siteName: "Portfolio van Ryusei Tsukamoto",
    locale: "nl_NL",
  }, ar: {
    title: "معرض أعمال Ryusei Tsukamoto | التطوير والرسم والموسيقى والاستثمار",
    description:
      "معرض أعمال Ryusei Tsukamoto، ويجمع مشاريع التطوير والرسوم والموسيقى والمقالات وأبحاث الاستثمار.",
    ogTitle: "معرض أعمال Ryusei Tsukamoto",
    ogDescription:
      "مشاريع التطوير والرسوم والموسيقى والمقالات وأبحاث الاستثمار من Ryusei Tsukamoto.",
    twitterDescription:
      "معرض أعمال Ryusei Tsukamoto: التطوير والرسم والموسيقى والمقالات وأبحاث الاستثمار.",
    siteName: "معرض أعمال Ryusei Tsukamoto",
    locale: "ar_SA",
  }, ru: {
    title: "Портфолио Ryusei Tsukamoto | Разработка, иллюстрация, музыка и инвестиции",
    description:
      "Портфолио Ryusei Tsukamoto, объединяющее проекты разработки, иллюстрации, музыку, статьи и инвестиционные исследования.",
    ogTitle: "Портфолио Ryusei Tsukamoto",
    ogDescription:
      "Проекты разработки, иллюстрации, музыка, статьи и инвестиционные исследования Ryusei Tsukamoto.",
    twitterDescription:
      "Портфолио Ryusei Tsukamoto: разработка, иллюстрация, музыка, статьи и инвестиционные исследования.",
    siteName: "Портфолио Ryusei Tsukamoto",
    locale: "ru_RU",
  }, tr: {
    title: "Ryusei Tsukamoto Portföyü | Geliştirme, İllüstrasyon, Müzik ve Yatırım",
    description:
      "Ryusei Tsukamoto'nun geliştirme projelerini, illüstrasyonlarını, müziğini, yazılarını ve yatırım araştırmalarını bir araya getiren portföyü.",
    ogTitle: "Ryusei Tsukamoto Portföyü",
    ogDescription:
      "Ryusei Tsukamoto'nun geliştirme projeleri, illüstrasyonları, müziği, yazıları ve yatırım araştırmaları.",
    twitterDescription:
      "Ryusei Tsukamoto'nun portföyü: geliştirme, illüstrasyon, müzik, yazılar ve yatırım araştırmaları.",
    siteName: "Ryusei Tsukamoto Portföyü",
    locale: "tr_TR",
  }, pl: {
    title: "Portfolio Ryusei Tsukamoto | Programowanie, ilustracja, muzyka i inwestowanie",
    description:
      "Portfolio Ryusei Tsukamoto, łączące projekty programistyczne, ilustracje, muzykę, artykuły i analizy inwestycyjne.",
    ogTitle: "Portfolio Ryusei Tsukamoto",
    ogDescription:
      "Projekty programistyczne, ilustracje, muzyka, artykuły i analizy inwestycyjne Ryusei Tsukamoto.",
    twitterDescription:
      "Portfolio Ryusei Tsukamoto: programowanie, ilustracja, muzyka, artykuły i analizy inwestycyjne.",
    siteName: "Portfolio Ryusei Tsukamoto",
    locale: "pl_PL",
  }, sv: {
    title: "Portfolio Ryusei Tsukamoto | Utveckling, illustration, musik och investering",
    description:
      "Portfolio Ryusei Tsukamoto, som samlar utvecklingsprojekt, illustrationer, musik, artiklar och investeringsanalys.",
    ogTitle: "Portfolio Ryusei Tsukamoto",
    ogDescription:
      "Utvecklingsprojekt, illustrationer, musik, artiklar och investeringsanalys av Ryusei Tsukamoto.",
    twitterDescription:
      "Portfolio Ryusei Tsukamoto: utveckling, illustration, musik, artiklar och investeringsanalys.",
    siteName: "Portfolio Ryusei Tsukamoto",
    locale: "sv_SE",
  },
} as const;

async function currentPathname(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-pathname") ?? "/";
}

export async function generateMetadata(): Promise<Metadata> {
  const pathname = await currentPathname();
  const language = languageFromPathname(pathname);
  const copy = SITE_COPY[language];
  const basePath = stripLanguagePrefix(pathname);
  const canonical = pathname;
  const alternates: Metadata["alternates"] = hasLocalizedVersion(basePath)
    ? {
        canonical,
        languages: {
          ja: basePath,
          en: pathInLanguage(basePath, "en"),
          "zh-CN": pathInLanguage(basePath, "zh"),
          ko: pathInLanguage(basePath, "ko"),
          es: pathInLanguage(basePath, "es"),
          fr: pathInLanguage(basePath, "fr"),
          de: pathInLanguage(basePath, "de"),
          it: pathInLanguage(basePath, "it"),
          pt: pathInLanguage(basePath, "pt"), nl: pathInLanguage(basePath, "nl"), ar: pathInLanguage(basePath, "ar"), ru: pathInLanguage(basePath, "ru"), tr: pathInLanguage(basePath, "tr"), pl: pathInLanguage(basePath, "pl"), sv: pathInLanguage(basePath, "sv"),
          "x-default": basePath,
        },
      }
    : { canonical };

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://ryusei-tsukamoto.meteora-cs.com/"
    ),
    other: {
      "google-site-verification": "G-7V8FYG7SDB",
    },
    title: copy.title,
    description: copy.description,
    keywords: [
      "Ryusei Tsukamoto",
      "Developer Portfolio",
      "Software Engineer",
      "Illustrator",
      "Musician",
      "Blogger",
      "Investor",
      "Web Application",
      "Next.js",
    ],
    openGraph: {
      title: copy.ogTitle,
      description: copy.ogDescription,
      url: canonical,
      siteName: copy.siteName,
      locale: copy.locale,
      alternateLocale: LANGUAGES.filter((lang) => lang !== language).map(
        (lang) => OG_LOCALE[lang]
      ),
      type: "website",
      images: ["/icon.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.ogTitle,
      description: copy.twitterDescription,
      images: ["/icon.png"],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "Ryusei Tsukamoto",
    },
    icons: {
      icon: [
        { url: "/icon.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [
        { url: "/icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    alternates,
  };
}

function jsonLdFor(language: Language) {
  const homeUrl = `https://ryusei-tsukamoto.meteora-cs.com${language === "ja" ? "/" : pathInLanguage("/", language)}`;
  const siteName = {
    ja: "塚本隆正ポートフォリオ",
    en: "Ryusei Tsukamoto Portfolio",
    zh: "塚本隆正作品集",
    ko: "츠카모토 류세이 포트폴리오",
    es: "Portafolio de Ryusei Tsukamoto", fr: "Portfolio de Ryusei Tsukamoto", de: "Portfolio von Ryusei Tsukamoto", it: "Portfolio di Ryusei Tsukamoto", pt: "Portfólio de Ryusei Tsukamoto", nl: "Portfolio van Ryusei Tsukamoto", ar: "معرض أعمال Ryusei Tsukamoto", ru: "Портфолио Ryusei Tsukamoto", tr: "Ryusei Tsukamoto Portföyü", pl: "Portfolio Ryusei Tsukamoto", sv: "Portfolio Ryusei Tsukamoto",
  }[language];
  const description = {
    ja: "塚本隆正（Ryusei Tsukamoto）の開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめたポートフォリオサイトです。",
    en: "The portfolio of Ryusei Tsukamoto, bringing together development projects, illustrations, music, articles, and investment research.",
    zh: "塚本隆正（Ryusei Tsukamoto）的作品集网站，汇总开发项目、插画、音乐、文章与投资研究。",
    ko: "츠카모토 류세이(Ryusei Tsukamoto)의 개발 프로젝트, 일러스트, 음악, 기사, 투자 리서치를 모은 포트폴리오 사이트입니다.",
    es: "El portafolio de Ryusei Tsukamoto, que reúne proyectos de desarrollo, ilustraciones, música, artículos e investigación de inversión.", fr: "Le portfolio de Ryusei Tsukamoto, qui réunit projets de développement, illustrations, musique, articles et recherche en investissement.", de: "Das Portfolio von Ryusei Tsukamoto, das Entwicklungsprojekte, Illustrationen, Musik, Artikel und Investment-Research zusammenführt.", it: "Il portfolio di Ryusei Tsukamoto, che riunisce progetti di sviluppo, illustrazioni, musica, articoli e ricerca sugli investimenti.", pt: "O portfólio de Ryusei Tsukamoto, que reúne projetos de desenvolvimento, ilustrações, música, artigos e pesquisa de investimentos.", nl: "Het portfolio van Ryusei Tsukamoto, dat ontwikkelprojecten, illustraties, muziek, artikelen en beleggingsonderzoek samenbrengt.", ar: "معرض أعمال Ryusei Tsukamoto، ويجمع مشاريع التطوير والرسوم والموسيقى والمقالات وأبحاث الاستثمار.", ru: "Портфолио Ryusei Tsukamoto, объединяющее проекты разработки, иллюстрации, музыку, статьи и инвестиционные исследования.", tr: "Ryusei Tsukamoto'nun geliştirme projelerini, illüstrasyonlarını, müziğini, yazılarını ve yatırım araştırmalarını bir araya getiren portföyü.", pl: "Portfolio Ryusei Tsukamoto, łączące projekty programistyczne, ilustracje, muzykę, artykuły i analizy inwestycyjne.", sv: "Portfolio Ryusei Tsukamoto, som samlar utvecklingsprojekt, illustrationer, musik, artiklar och investeringsanalys.",
  }[language];
  const personName = language === "en" || language === "es" || language === "fr" || language === "de" || language === "it" || language === "pt" ? "Ryusei Tsukamoto" : language === "nl" ? "Ryusei Tsukamoto" : language === "ar" ? "Ryusei Tsukamoto" : language === "ru" ? "Ryusei Tsukamoto"  : language === "tr" ? "Ryusei Tsukamoto" : language === "pl" ? "Ryusei Tsukamoto" : language === "sv" ? "Ryusei Tsukamoto": "塚本隆正";
  const knowsAbout = {
    ja: ["Web開発", "イラスト", "音楽", "投資リサーチ", "Formula 1"],
    en: ["Web development", "Illustration", "Music", "Investment research", "Formula 1"],
    zh: ["Web开发", "插画", "音乐", "投资研究", "Formula 1"],
    ko: ["웹 개발", "일러스트", "음악", "투자 리서치", "Formula 1"],
    es: ["Desarrollo web", "Ilustración", "Música", "Investigación de inversión", "Formula 1"],
    fr: ["Développement web", "Illustration", "Musique", "Recherche en investissement", "Formula 1"],
    de: ["Webentwicklung", "Illustration", "Musik", "Investment-Research", "Formula 1"], it: ["Sviluppo web", "Illustrazione", "Musica", "Ricerca sugli investimenti", "Formula 1"], pt: ["Desenvolvimento web", "Ilustração", "Música", "Pesquisa de investimentos", "Formula 1"], nl: ["Webontwikkeling", "Illustratie", "Muziek", "Beleggingsonderzoek", "Formula 1"], ar: ["تطوير الويب", "الرسم", "الموسيقى", "أبحاث الاستثمار", "Formula 1"], ru: ["Веб-разработка", "Иллюстрация", "Музыка", "Инвестиционные исследования", "Formula 1"], tr: ["Web geliştirme", "İllüstrasyon", "Müzik", "Yatırım araştırmaları", "Formula 1"], pl: ["Tworzenie stron internetowych", "Ilustracja", "Muzyka", "Analizy inwestycyjne", "Formula 1"], sv: ["Webbutveckling", "Illustration", "Musik", "Investeringsanalys", "Formula 1"],
  }[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://ryusei-tsukamoto.meteora-cs.com/#website",
        name: siteName,
        alternateName: ["塚本隆正ポートフォリオ", "Ryusei Tsukamoto Portfolio", "塚本隆正作品集", "츠카모토 류세이 포트폴리오", "Portafolio de Ryusei Tsukamoto", "Portfolio de Ryusei Tsukamoto", "Portfolio von Ryusei Tsukamoto", "Portfolio di Ryusei Tsukamoto", "Portfólio de Ryusei Tsukamoto", "Portfolio van Ryusei Tsukamoto", "معرض أعمال Ryusei Tsukamoto", "Портфолио Ryusei Tsukamoto", "Ryusei Tsukamoto Portföyü", "Portfolio Ryusei Tsukamoto", "Portfolio Ryusei Tsukamoto"].filter(
          (name) => name !== siteName
        ),
        url: homeUrl,
        inLanguage: HTML_LANG[language],
        description,
        author: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person",
        name: personName,
        alternateName: language === "en" || language === "es" || language === "fr" || language === "de" || language === "it" || language === "pt" ? "塚本隆正" : language === "nl" ? "塚本隆正" : language === "ar" ? "塚本隆正" : language === "ru" ? "塚本隆正"  : language === "tr" ? "塚本隆正" : language === "pl" ? "塚本隆正" : language === "sv" ? "塚本隆正": "Ryusei Tsukamoto",
        url: homeUrl,
        email: "contact@meteora-cs.com",
        sameAs: ["https://github.com/rt18formula1"],
        knowsAbout,
      },
      {
        "@type": "ProfilePage",
        "@id": "https://ryusei-tsukamoto.meteora-cs.com/#profilepage",
        url: homeUrl,
        name:
          language === "ja"
            ? "塚本隆正（Ryusei Tsukamoto）ポートフォリオ"
            : siteName,
        inLanguage: HTML_LANG[language],
        isPartOf: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#website" },
        mainEntity: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person" },
      },
    ],
  };
}

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = await currentPathname();
  const lang = languageFromPathname(pathname);
  return (
    <html lang={HTML_LANG[lang]} dir={isRtlLanguage(lang) ? "rtl" : "ltr"} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-black font-sans selection:bg-black selection:text-white">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-7V8FYG7SDB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-7V8FYG7SDB');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFor(lang)) }}
        />
        <DomainMigrationBanner />
        <LanguageProvider>
          <CartProvider>
            {children}
            <CookieBanner />
          </CartProvider>
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
