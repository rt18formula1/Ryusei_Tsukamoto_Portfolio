import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "es",
  title: "Calendario | Portafolio de Ryusei Tsukamoto",
  description: "Calendario de horarios y eventos de Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
