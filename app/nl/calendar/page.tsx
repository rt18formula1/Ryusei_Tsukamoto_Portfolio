import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "nl",
  title: "Kalender | Portfolio van Ryusei Tsukamoto",
  description: "Kalender met afspraken en evenementen van Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
