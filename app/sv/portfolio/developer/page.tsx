import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "sv",
  title: "Utvecklare | Portfolio Ryusei Tsukamoto",
  description: "Webbutveckling som rt18.dev: webbapplikationer, verktyg och automatisering.",
});

export { default } from "@/app/portfolio/developer/page";
