import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "de",
  title: "Links | Portfolio von Ryusei Tsukamoto",
  description: "Profil, Aktivitätsverlauf, Projekte und externe Links von Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
