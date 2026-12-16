import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "de",
  title: "Registrierung | Shop | Portfolio von Ryusei Tsukamoto",
  description: "Erstellen Sie ein Konto im Shop.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
