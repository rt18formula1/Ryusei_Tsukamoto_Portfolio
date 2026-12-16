import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "fr",
  title: "Développeur | Portfolio de Ryusei Tsukamoto",
  description: "Développement web sous le nom rt18.dev : applications web, outils et automatisation.",
});

export { default } from "@/app/portfolio/developer/page";
