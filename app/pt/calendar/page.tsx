import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "pt",
  title: "Calendário | Portfólio de Ryusei Tsukamoto",
  description: "Calendário com compromissos e eventos de Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
