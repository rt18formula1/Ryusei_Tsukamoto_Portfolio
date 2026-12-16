import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "es",
  title: "Desarrollador | Portafolio de Ryusei Tsukamoto",
  description: "Desarrollo web como rt18.dev: aplicaciones web, herramientas y automatización.",
});

export { default } from "@/app/portfolio/developer/page";
