import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "tr",
  title: "Geliştirici | Ryusei Tsukamoto Portföyü",
  description: "rt18.dev adıyla web geliştirme: web uygulamaları, araçlar ve otomasyon.",
});

export { default } from "@/app/portfolio/developer/page";
