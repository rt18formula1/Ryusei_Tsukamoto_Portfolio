import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/login",
  language: "nl",
  title: "Inloggen | Winkel | Portfolio van Ryusei Tsukamoto",
  description: "Log in bij de winkel.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/login/page";
