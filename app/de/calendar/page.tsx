import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "de",
  title: "Kalender | Portfolio von Ryusei Tsukamoto",
  description: "Kalender mit Terminen und Veranstaltungen von Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
