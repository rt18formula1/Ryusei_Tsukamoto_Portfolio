import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "sv",
  title: "Länkar | Portfolio Ryusei Tsukamoto",
  description: "Profil, aktivitetshistorik, projekt och externa länkar för Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
