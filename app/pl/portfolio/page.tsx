import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "pl",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Projekty programistyczne, ilustracje i prace muzyczne Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
