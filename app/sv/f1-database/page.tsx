import { localizedMetadata } from "@/lib/i18n-metadata";
export const metadata = localizedMetadata({
  path: "/f1-database",
  language: "sv",
  title: "F1-databas | Portfolio Ryusei Tsukamoto",
  description: "Formula 1-databas (F1) med schema, tävlingsresultat samt information om förare och team.",
});

export { default } from "@/app/f1-database/page";
