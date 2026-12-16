import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "it",
  title: "Notizie | Portfolio di Ryusei Tsukamoto",
  description: "Notizie e articoli sulle attività di Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
