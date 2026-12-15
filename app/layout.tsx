import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/language-provider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CartProvider } from "@/components/shop/cart-context";
import { CookieBanner } from "@/components/cookie-banner";
import { DomainMigrationBanner } from "@/components/domain-migration-banner";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ryusei-tsukamoto.meteora-cs.com/"
  ),
  other: {
    'google-site-verification': 'G-7V8FYG7SDB',
  },
  title: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ｜開発・イラスト・音楽・投資",
  description:
    "塚本隆正（Ryusei Tsukamoto）のポートフォリオサイトです。開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめています。",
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
    title: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
    description:
      "塚本隆正の開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめたポートフォリオサイトです。",
    url: "/",
    siteName: "塚本隆正ポートフォリオ",
    locale: "ja_JP",
    type: "website",
    images: ["/icon.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
    description: "塚本隆正の開発・イラスト・音楽・記事・投資リサーチのポートフォリオです。",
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
  alternates: {
    canonical: "/",
  },
};


const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ryusei-tsukamoto.meteora-cs.com/#website",
      name: "塚本隆正ポートフォリオ",
      alternateName: "Ryusei Tsukamoto Portfolio",
      url: "https://ryusei-tsukamoto.meteora-cs.com/",
      inLanguage: "ja",
      description:
        "塚本隆正（Ryusei Tsukamoto）の開発プロジェクト、イラスト、音楽、記事、投資リサーチをまとめたポートフォリオサイトです。",
      author: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person",
      name: "塚本隆正",
      alternateName: "Ryusei Tsukamoto",
      url: "https://ryusei-tsukamoto.meteora-cs.com/",
      email: "contact@meteora-cs.com",
      sameAs: ["https://github.com/rt18formula1"],
      knowsAbout: ["Web開発", "イラスト", "音楽", "投資リサーチ", "Formula 1"],
    },
    {
      "@type": "ProfilePage",
      "@id": "https://ryusei-tsukamoto.meteora-cs.com/#profilepage",
      url: "https://ryusei-tsukamoto.meteora-cs.com/",
      name: "塚本隆正（Ryusei Tsukamoto）ポートフォリオ",
      isPartOf: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#website" },
      mainEntity: { "@id": "https://ryusei-tsukamoto.meteora-cs.com/#person" },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
