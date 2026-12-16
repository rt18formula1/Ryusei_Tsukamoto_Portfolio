import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "fr",
  title: "Liens | Portfolio de Ryusei Tsukamoto",
  description: "Profil, historique d'activité, projets et liens externes de Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
