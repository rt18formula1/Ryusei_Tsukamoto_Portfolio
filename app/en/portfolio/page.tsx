import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/portfolio",
  language: "en",
  title: "Portfolio | Ryusei Tsukamoto",
  description: "Works by Ryusei Tsukamoto across development projects, illustration, and music.",
});

export { default } from "@/app/portfolio/page";
