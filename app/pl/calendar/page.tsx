import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "pl",
  title: "Kalendarz | Portfolio Ryusei Tsukamoto",
  description: "Kalendarz harmonogramu i wydarzeń Ryusei Tsukamoto.",
});

export { default } from "@/app/calendar/page";
