import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "tr",
  title: "Portföy | Ryusei Tsukamoto",
  description: "Ryusei Tsukamoto'nun geliştirme projeleri, illüstrasyonları ve müzik çalışmaları.",
});

export { default } from "@/app/portfolio/page";
