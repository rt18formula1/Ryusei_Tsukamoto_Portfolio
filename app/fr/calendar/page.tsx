import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "fr",
  title: "Calendrier | Portfolio de Ryusei Tsukamoto",
  description: "Calendrier des horaires et événements de Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
