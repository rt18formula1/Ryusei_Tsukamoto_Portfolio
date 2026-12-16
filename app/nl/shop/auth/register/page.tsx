import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "nl",
  title: "Registreren | Winkel | Portfolio van Ryusei Tsukamoto",
  description: "Maak een account aan in de winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
