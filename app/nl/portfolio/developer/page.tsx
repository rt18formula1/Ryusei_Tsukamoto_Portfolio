import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "nl",
  title: "Ontwikkelaar | Portfolio van Ryusei Tsukamoto",
  description: "Webontwikkeling onder de naam rt18.dev: webapplicaties, tools en automatisering.",
});

export { default } from "@/app/portfolio/developer/page";
