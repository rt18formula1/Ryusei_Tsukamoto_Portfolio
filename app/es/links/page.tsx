import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "es",
  title: "Enlaces | Portafolio de Ryusei Tsukamoto",
  description: "Perfil, historial de actividad, proyectos y enlaces externos de Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
