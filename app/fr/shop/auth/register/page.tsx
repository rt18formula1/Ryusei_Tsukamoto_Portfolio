import { localizedMetadata } from "@/lib/i18n-metadata";

export const metadata = localizedMetadata({
  path: "/shop/auth/register",
  language: "fr",
  title: "Inscription | Boutique | Portfolio de Ryusei Tsukamoto",
  description: "Créez un compte dans la boutique.",
  noIndex: true,
});

export { default } from "@/app/shop/auth/register/page";
