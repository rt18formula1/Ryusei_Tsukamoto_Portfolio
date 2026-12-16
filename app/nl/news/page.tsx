import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/news",
  language: "nl",
  title: "Nieuws | Portfolio van Ryusei Tsukamoto",
  description: "Nieuws en artikelen over de activiteiten van Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
