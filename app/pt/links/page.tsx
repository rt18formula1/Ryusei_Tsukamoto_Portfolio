import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "pt",
  title: "Links | Portfólio de Ryusei Tsukamoto",
  description: "Perfil, histórico de atividades, projetos e links externos de Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
