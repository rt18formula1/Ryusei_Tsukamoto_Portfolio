import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "de",
  title: "Neuigkeiten | Portfolio von Ryusei Tsukamoto",
  description: "Neuigkeiten und Artikel über die Aktivitäten von Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
