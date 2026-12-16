import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "ru",
  title: "Календарь | Портфолио Ryusei Tsukamoto",
  description: "Календарь расписания и событий Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
