import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "nl",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Ontwikkelprojecten, illustraties en muzikale werken van Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
