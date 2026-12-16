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
import { hasEnglishVersion, isEnglishPath, stripEnglishPrefix } from "@/lib/i18n";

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
} as const;

async function currentPathname(): Promise<string> {
  const headerList = await headers();
  return headerList.get("x-pathname") ?? "/";
}

export async function generateMetadata(): Promise<Metadata> {
  const pathname = await currentPathname();
  const language = isEnglishPath(pathname) ? "en" : "ja";
  const copy = SITE_COPY[language];
  const basePath = stripEnglishPrefix(pathname);
  const canonical = pathname;
  const alternates: Metadata["alternates"] = hasEnglishVersion(basePath)
    ? {
        canonical,
        languages: {
          ja: basePath,
          en: basePath === "/" ? "/en" : `/en${basePath}`,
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
      alternateLocale: [language === "en" ? "ja_JP" : "en_US"],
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

function jsonLdFor(language: "ja" | "en") {
  const isEn = language === "en";
  const homeUrl = isEn
    ? "https://ryusei-tsukamoto.meteora-cs.com/en"
    : "https://ryusei-tsukamoto.meteora-cs.com/";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://ryusei-tsukamoto.meteora-cs.com/#website",
        name: isEn ? "Ryusei Tsukamoto Portfolio" : "塚本隆正ポートフォリオ",
        alternateName: isEn ? "塚本隆正ポートフォリオ" : "Ryusei Tsukamoto Portfolio",
        url: homeUrl,
        inLanguage: language,
        description: isEn
          ? "The portfolio of Ryusei Tsukamoto, bringing together development projects, illustrations, music, articles, and investment research."
          : "塚本隆正（Ryusei Tsukamoto）の開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめたポートフォリオサイトです。",
        author: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person",
        name: isEn ? "Ryusei Tsukamoto" : "塚本隆正",
        alternateName: isEn ? "塚本隆正" : "Ryusei Tsukamoto",
        url: homeUrl,
        email: "contact@meteora-cs.com",
        sameAs: ["https://github.com/rt18formula1"],
        knowsAbout: isEn
          ? ["Web development", "Illustration", "Music", "Investment research", "Formula 1"]
          : ["Web開発", "イラスト", "音楽", "投資リサーチ", "Formula 1"],
      },
      {
        "@type": "ProfilePage",
        "@id": "https://ryusei-tsukamoto.meteora-cs.com/#profilepage",
        url: homeUrl,
        name: isEn
          ? "Ryusei Tsukamoto Portfolio"
          : "塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
        inLanguage: language,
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
  const lang = isEnglishPath(pathname) ? "en" : "ja";
  return (
    <html lang={lang} className="h-full antialiased">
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
