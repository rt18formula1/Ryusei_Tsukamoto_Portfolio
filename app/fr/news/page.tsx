import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "fr",
  title: "Actualités | Portfolio de Ryusei Tsukamoto",
  description: "Actualités et articles sur les activités de Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
