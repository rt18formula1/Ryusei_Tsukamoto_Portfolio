import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "it",
  title: "Registrazione | Shop | Portfolio di Ryusei Tsukamoto",
  description: "Crea un account nello shop.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
