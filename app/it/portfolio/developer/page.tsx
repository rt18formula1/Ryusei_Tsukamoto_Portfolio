import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "it",
  title: "Sviluppatore | Portfolio di Ryusei Tsukamoto",
  description: "Sviluppo web con il nome rt18.dev: applicazioni web, strumenti e automazione.",
});

export { default } from "@/app/portfolio/developer/page";
