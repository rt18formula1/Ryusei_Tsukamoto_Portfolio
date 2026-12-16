import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const metadata = localizedMetadata({
  path: "/links",
  language: "nl",
  title: "Links | Portfolio van Ryusei Tsukamoto",
  description: "Profiel, activiteitengeschiedenis, projecten en externe links van Ryusei Tsukamoto.",
});

export { default } from "@/app/links/page";
