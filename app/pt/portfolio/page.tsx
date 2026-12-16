import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;
export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "pt",
  title: "Portfólio | Ryusei Tsukamoto",
  description: "Projetos de desenvolvimento, ilustrações e obras musicais de Ryusei Tsukamoto.",
});

export { default } from "@/app/portfolio/page";
