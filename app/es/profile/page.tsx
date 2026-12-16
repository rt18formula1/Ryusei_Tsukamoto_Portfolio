import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "es",
  title: "Perfil | Portafolio de Ryusei Tsukamoto",
  description: "Perfil, historial de actividad, principales servicios y obras publicados, identidades públicas y enlaces sociales de Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";
