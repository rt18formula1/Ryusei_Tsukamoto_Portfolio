import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "sv",
  title: "Registrera dig | Butik | Portfolio Ryusei Tsukamoto",
  description: "Skapa ett konto i butiken.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
