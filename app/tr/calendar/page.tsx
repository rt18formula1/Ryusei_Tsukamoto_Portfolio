import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "tr",
  title: "Takvim | Ryusei Tsukamoto Portföyü",
  description: "Ryusei Tsukamoto'nun program ve etkinlik takvimi.",
});

export { default } from "@/app/calendar/page";
