import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/profile",
  language: "pt",
  title: "Perfil | Portfólio de Ryusei Tsukamoto",
  description: "Perfil, histórico de atividades, principais serviços e obras publicados, identidades públicas e links sociais de Ryusei Tsukamoto.",
});

export { default } from "@/app/profile/page";
