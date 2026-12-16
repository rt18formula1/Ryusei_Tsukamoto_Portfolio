import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "de",
  title: "Entwickler | Portfolio von Ryusei Tsukamoto",
  description: "Webentwicklung unter dem Namen rt18.dev: Webanwendungen, Tools und Automatisierung.",
});

export { default } from "@/app/portfolio/developer/page";
