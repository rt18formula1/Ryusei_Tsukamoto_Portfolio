import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "sv",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Utvecklingsprojekt, illustrationer och musikverk av Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
