import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;

export const metadata = localizedMetadata({
  path: "/calendar",
  language: "en",
  title: "Calendar | Ryusei Tsukamoto Portfolio",
  description: "Schedule and events calendar of Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
