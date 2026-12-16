import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "de",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Entwicklungsprojekte, Illustrationen und Musikwerke von Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
