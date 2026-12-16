import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "en",
  title: "F1 Database | Ryusei Tsukamoto Portfolio",
  description: "Formula 1 database with schedules, race results, drivers, and teams.",
});

export { default } from "@/app/f1-database/page";
