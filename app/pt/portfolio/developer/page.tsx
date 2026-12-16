import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "pt",
  title: "Desenvolvedor | Portfólio de Ryusei Tsukamoto",
  description: "Desenvolvimento web com o nome rt18.dev: aplicações web, ferramentas e automação.",
});

export { default } from "@/app/portfolio/developer/page";
