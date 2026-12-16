import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "fr",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Projets de développement, illustrations et œuvres musicales de Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
