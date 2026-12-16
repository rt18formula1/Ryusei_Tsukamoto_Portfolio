import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";

export const metadata = localizedMetadata({
  path: "/portfolio/developer",
  language: "en",
  title: "Developer | Ryusei Tsukamoto Portfolio",
  description: "Web development as rt18.dev: web applications, tools, and automation.",
});

export { default } from "@/app/portfolio/developer/page";
