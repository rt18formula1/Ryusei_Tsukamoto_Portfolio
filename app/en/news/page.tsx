import { localizedMetadata } from "@/lib/i18n-metadata";
export const dynamic = "force-dynamic";
export const revalidate = 60;

export const metadata = localizedMetadata({
  path: "/news",
  language: "en",
  title: "News | Ryusei Tsukamoto Portfolio",
  description: "News and articles about the activities of Ryusei Tsukamoto.",
});

export { default } from "@/app/news/page";
