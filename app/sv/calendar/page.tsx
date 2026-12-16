import { localizedMetadata } from "@/lib/i18n-metadata";
export const revalidate = 3600;
export const metadata = localizedMetadata({
  path: "/calendar",
  language: "sv",
  title: "Kalender | Portfolio Ryusei Tsukamoto",
  description: "Kalender över Ryusei Tsukamotos schema och evenemang.",
});

export { default } from "@/app/calendar/page";
