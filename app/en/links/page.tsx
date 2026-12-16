import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";

export const metadata = localizedMetadata({
  path: "/links",
  language: "en",
  title: "Links | Ryusei Tsukamoto Portfolio",
  description: "Profile, activity history, projects, and external links of Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
