import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "it",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Progetti di sviluppo, illustrazioni e opere musicali di Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
