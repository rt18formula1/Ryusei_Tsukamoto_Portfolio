import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "it",
  title: "Calendario | Portfolio di Ryusei Tsukamoto",
  description: "Calendario con appuntamenti ed eventi di Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
