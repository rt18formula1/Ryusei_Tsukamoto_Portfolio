import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "fr",
  title: "Profil | Portfolio de Ryusei Tsukamoto",
  description: "Profil, historique d'activité, principaux services et œuvres publiés, identités publiques et liens sociaux de Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";
